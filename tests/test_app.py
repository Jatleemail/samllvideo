"""Tests for the small video management system (小视频管理系统)."""
import io
import os
import tempfile

import pytest

# Add the project root to sys.path so app can be imported
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

import app as video_app


@pytest.fixture
def client(tmp_path):
    """Create a test client with a temporary database and upload folder."""
    db_path = str(tmp_path / "test_videos.db")
    upload_path = str(tmp_path / "uploads")
    os.makedirs(upload_path, exist_ok=True)

    video_app.app.config["TESTING"] = True
    video_app.app.config["DATABASE"] = db_path
    video_app.DATABASE = db_path
    video_app.app.config["UPLOAD_FOLDER"] = upload_path
    video_app.UPLOAD_FOLDER = upload_path
    video_app.app.config["WTF_CSRF_ENABLED"] = False

    # Initialise the test database
    video_app.init_db()

    with video_app.app.test_client() as c:
        yield c


def make_video_file(filename="test.mp4", content=b"fake video content"):
    """Return a FileStorage-like object for upload tests."""
    return (io.BytesIO(content), filename)


# -----------------------------------------------------------------------
# Index / list
# -----------------------------------------------------------------------

def test_index_empty(client):
    """Index page renders without videos."""
    rv = client.get("/")
    assert rv.status_code == 200
    assert "暂无视频" in rv.data.decode("utf-8")


def test_index_shows_video_after_upload(client):
    """A video uploaded via POST appears on the index page."""
    rv = client.post(
        "/upload",
        data={
            "title": "测试视频",
            "description": "描述",
            "file": make_video_file(),
        },
        content_type="multipart/form-data",
        follow_redirects=True,
    )
    assert rv.status_code == 200
    assert "测试视频" in rv.data.decode("utf-8")


# -----------------------------------------------------------------------
# Upload
# -----------------------------------------------------------------------

def test_upload_get(client):
    """Upload page renders correctly."""
    rv = client.get("/upload")
    assert rv.status_code == 200
    assert "上传视频" in rv.data.decode("utf-8")


def test_upload_missing_title(client):
    """Upload without a title shows an error."""
    rv = client.post(
        "/upload",
        data={"title": "", "file": make_video_file()},
        content_type="multipart/form-data",
    )
    assert rv.status_code == 200
    assert "视频标题不能为空" in rv.data.decode("utf-8")


def test_upload_missing_file(client):
    """Upload without a file shows an error."""
    rv = client.post(
        "/upload",
        data={"title": "无文件视频"},
        content_type="multipart/form-data",
    )
    assert rv.status_code == 200
    assert "请选择视频文件" in rv.data.decode("utf-8")


def test_upload_invalid_extension(client):
    """Upload with an unsupported extension shows an error."""
    rv = client.post(
        "/upload",
        data={"title": "坏文件", "file": make_video_file("evil.exe")},
        content_type="multipart/form-data",
    )
    assert rv.status_code == 200
    assert "不支持的文件格式" in rv.data.decode("utf-8")


def test_upload_success(client):
    """Valid upload redirects to index with a success flash."""
    rv = client.post(
        "/upload",
        data={"title": "好视频", "file": make_video_file("good.mp4")},
        content_type="multipart/form-data",
        follow_redirects=True,
    )
    assert rv.status_code == 200
    assert "视频上传成功" in rv.data.decode("utf-8")


# -----------------------------------------------------------------------
# View
# -----------------------------------------------------------------------

def test_view_not_found(client):
    """Viewing a non-existent video returns 404."""
    rv = client.get("/video/9999")
    assert rv.status_code == 404


def test_view_existing_video(client):
    """View page renders for an existing video."""
    client.post(
        "/upload",
        data={"title": "播放测试", "file": make_video_file()},
        content_type="multipart/form-data",
        follow_redirects=True,
    )
    # The first uploaded video has id=1
    rv = client.get("/video/1")
    assert rv.status_code == 200
    assert "播放测试" in rv.data.decode("utf-8")


# -----------------------------------------------------------------------
# Edit
# -----------------------------------------------------------------------

def test_edit_not_found(client):
    """Editing a non-existent video returns 404."""
    rv = client.get("/edit/9999")
    assert rv.status_code == 404


def test_edit_get(client):
    """Edit page renders for an existing video."""
    client.post(
        "/upload",
        data={"title": "原标题", "file": make_video_file()},
        content_type="multipart/form-data",
        follow_redirects=True,
    )
    rv = client.get("/edit/1")
    assert rv.status_code == 200
    assert "原标题" in rv.data.decode("utf-8")


def test_edit_post_success(client):
    """Editing a video updates its title."""
    client.post(
        "/upload",
        data={"title": "旧标题", "file": make_video_file()},
        content_type="multipart/form-data",
        follow_redirects=True,
    )
    rv = client.post(
        "/edit/1",
        data={"title": "新标题", "description": "新描述"},
        follow_redirects=True,
    )
    assert rv.status_code == 200
    assert "新标题" in rv.data.decode("utf-8")
    assert "视频信息已更新" in rv.data.decode("utf-8")


def test_edit_post_empty_title(client):
    """Editing a video with an empty title shows an error."""
    client.post(
        "/upload",
        data={"title": "有标题", "file": make_video_file()},
        content_type="multipart/form-data",
        follow_redirects=True,
    )
    rv = client.post("/edit/1", data={"title": "", "description": ""})
    assert rv.status_code == 200
    assert "视频标题不能为空" in rv.data.decode("utf-8")


# -----------------------------------------------------------------------
# Delete
# -----------------------------------------------------------------------

def test_delete_not_found(client):
    """Deleting a non-existent video returns 404."""
    rv = client.post("/delete/9999")
    assert rv.status_code == 404


def test_delete_success(client):
    """Deleting an existing video redirects to index with flash."""
    client.post(
        "/upload",
        data={"title": "待删除", "file": make_video_file()},
        content_type="multipart/form-data",
        follow_redirects=True,
    )
    rv = client.post("/delete/1", follow_redirects=True)
    assert rv.status_code == 200
    assert "视频已删除" in rv.data.decode("utf-8")
    # Should no longer appear in index
    assert "待删除" not in rv.data.decode("utf-8")


# -----------------------------------------------------------------------
# Search
# -----------------------------------------------------------------------

def test_search_finds_by_title(client):
    """Search returns matching videos."""
    client.post(
        "/upload",
        data={"title": "搜索测试视频", "file": make_video_file()},
        content_type="multipart/form-data",
        follow_redirects=True,
    )
    rv = client.get("/?q=搜索")
    assert rv.status_code == 200
    assert "搜索测试视频" in rv.data.decode("utf-8")


def test_search_no_results(client):
    """Search with no matches shows empty state."""
    rv = client.get("/?q=不存在的视频xyz")
    assert rv.status_code == 200
    assert "暂无视频" in rv.data.decode("utf-8")


# -----------------------------------------------------------------------
# Utility helpers
# -----------------------------------------------------------------------

def test_allowed_file_accepts_valid():
    for ext in ("mp4", "avi", "mov", "mkv", "flv", "wmv", "webm"):
        assert video_app.allowed_file(f"video.{ext}") is True


def test_allowed_file_rejects_invalid():
    for name in ("virus.exe", "doc.pdf", "archive.zip", "noextension"):
        assert video_app.allowed_file(name) is False
