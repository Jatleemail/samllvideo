import os
import sqlite3
from datetime import datetime

from flask import (
    Flask,
    abort,
    flash,
    g,
    redirect,
    render_template,
    request,
    send_from_directory,
    url_for,
)
from werkzeug.utils import secure_filename

app = Flask(__name__)
_default_secret = os.urandom(24).hex()
app.secret_key = os.environ.get("SECRET_KEY", _default_secret)

UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "uploads")
ALLOWED_EXTENSIONS = {"mp4", "avi", "mov", "mkv", "flv", "wmv", "webm"}
MAX_CONTENT_LENGTH = 500 * 1024 * 1024  # 500 MB

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = MAX_CONTENT_LENGTH

DATABASE = os.path.join(os.path.dirname(__file__), "videos.db")


def get_db():
    db = getattr(g, "_database", None)
    if db is None:
        db = g._database = sqlite3.connect(DATABASE)
        db.row_factory = sqlite3.Row
    return db


@app.teardown_appcontext
def close_connection(exception):
    db = getattr(g, "_database", None)
    if db is not None:
        db.close()


def init_db():
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    db = sqlite3.connect(DATABASE)
    db.execute(
        """
        CREATE TABLE IF NOT EXISTS videos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            filename TEXT NOT NULL,
            upload_time TEXT NOT NULL,
            size INTEGER NOT NULL DEFAULT 0
        )
        """
    )
    db.commit()
    db.close()


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


@app.route("/")
def index():
    query = request.args.get("q", "").strip()
    db = get_db()
    if query:
        rows = db.execute(
            "SELECT * FROM videos WHERE title LIKE ? OR description LIKE ? ORDER BY id DESC",
            (f"%{query}%", f"%{query}%"),
        ).fetchall()
    else:
        rows = db.execute("SELECT * FROM videos ORDER BY id DESC").fetchall()
    return render_template("index.html", videos=rows, query=query)


@app.route("/upload", methods=["GET", "POST"])
def upload():
    if request.method == "POST":
        title = request.form.get("title", "").strip()
        description = request.form.get("description", "").strip()

        if not title:
            flash("视频标题不能为空", "error")
            return render_template("upload.html")

        if "file" not in request.files:
            flash("请选择视频文件", "error")
            return render_template("upload.html")

        file = request.files["file"]
        if file.filename == "":
            flash("请选择视频文件", "error")
            return render_template("upload.html")

        if not allowed_file(file.filename):
            flash("不支持的文件格式，请上传 mp4、avi、mov、mkv、flv、wmv 或 webm 格式的视频", "error")
            return render_template("upload.html")

        filename = secure_filename(file.filename)
        # Avoid filename collisions
        base, ext = os.path.splitext(filename)
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S%f")
        filename = f"{base}_{timestamp}{ext}"

        save_path = os.path.join(app.config["UPLOAD_FOLDER"], filename)
        file.save(save_path)
        size = os.path.getsize(save_path)

        db = get_db()
        db.execute(
            "INSERT INTO videos (title, description, filename, upload_time, size) VALUES (?, ?, ?, ?, ?)",
            (title, description, filename, datetime.now().strftime("%Y-%m-%d %H:%M:%S"), size),
        )
        db.commit()
        flash("视频上传成功", "success")
        return redirect(url_for("index"))

    return render_template("upload.html")


@app.route("/video/<int:video_id>")
def view_video(video_id):
    db = get_db()
    video = db.execute("SELECT * FROM videos WHERE id = ?", (video_id,)).fetchone()
    if video is None:
        abort(404)
    return render_template("view.html", video=video)


@app.route("/edit/<int:video_id>", methods=["GET", "POST"])
def edit_video(video_id):
    db = get_db()
    video = db.execute("SELECT * FROM videos WHERE id = ?", (video_id,)).fetchone()
    if video is None:
        abort(404)

    if request.method == "POST":
        title = request.form.get("title", "").strip()
        description = request.form.get("description", "").strip()

        if not title:
            flash("视频标题不能为空", "error")
            return render_template("edit.html", video=video)

        db.execute(
            "UPDATE videos SET title = ?, description = ? WHERE id = ?",
            (title, description, video_id),
        )
        db.commit()
        flash("视频信息已更新", "success")
        return redirect(url_for("view_video", video_id=video_id))

    return render_template("edit.html", video=video)


@app.route("/delete/<int:video_id>", methods=["POST"])
def delete_video(video_id):
    db = get_db()
    video = db.execute("SELECT * FROM videos WHERE id = ?", (video_id,)).fetchone()
    if video is None:
        abort(404)

    file_path = os.path.join(app.config["UPLOAD_FOLDER"], video["filename"])
    if os.path.exists(file_path):
        os.remove(file_path)

    db.execute("DELETE FROM videos WHERE id = ?", (video_id,))
    db.commit()
    flash("视频已删除", "success")
    return redirect(url_for("index"))


@app.route("/uploads/<path:filename>")
def serve_upload(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)


@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404


@app.errorhandler(413)
def file_too_large(e):
    flash("文件过大，最大支持 500MB", "error")
    return redirect(url_for("upload"))


if __name__ == "__main__":
    init_db()
    # NOTE: The built-in Flask development server is not suitable for production.
    # Use a production WSGI server such as Gunicorn or uWSGI instead:
    #   gunicorn -w 4 app:app
    app.run(debug=False)
