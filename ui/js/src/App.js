define(['js/src/menu.js'],function(Menu){
	var App = {
		template: `<component :is="sectionHeaderHtml"></component>`,
		components: {
			Menu,
		},
		data() {
			return {
				sectionHeaderHtml: 'Menu',
			}
		}
	}
	
	return App
})