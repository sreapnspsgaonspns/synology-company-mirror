window.DOM_VUE = window.DOM_VUE || {
	createApp(opt) {
		var target = opt.el;
		opt.template = $(target).html();
		delete opt.el;

		if (typeof opt.data == 'object') {
			var data = Object.assign({}, opt.data);
			opt.data = function () { return data }
		}

		var app = Vue.createApp(opt);

		// apply gloabl registered components
		for (var k in this.components) {
			app.component(k, this.components[k]);
		}

		return app.mount(target);
	},

	component(name, opt) {
		if (this.components?.[name] == null) {
			this.components[name] = opt;
		}
	},
	components: {},
}
