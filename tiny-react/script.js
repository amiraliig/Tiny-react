const TinyReact = (function () {


	let rootElement;
	let rootContainer;
	let hooks = [];
	let hookIndex = 0;

	function createElement(type, props, ...children) {
		return {
			type,
			props: {
				...(props || {}),
				children: children.flat(),
			},
		};
	}

	function useState(initialValue) {
		const currentIndex = hookIndex;

		hooks[currentIndex] =
			hooks[currentIndex] ?? initialValue;

		function setState(newValue) {
			hooks[currentIndex] = newValue;
			renderApp();
		}
		hookIndex++;

		return [hooks[currentIndex], setState];
	}

	function createDomNode(element) {
		if (typeof element === "string" || typeof element === "number") {
			return document.createTextNode(element);
		}

		if (typeof element.type === "function") {
			const renderedElement = element.type(element.props);
			return createDomNode(renderedElement);
		}

		const domNode = document.createElement(element.type);
		Object.keys(element.props).forEach(key => {
			if (key === "children") {
				return
			}
			if (key.startsWith("on")) {
				const enentName = key.slice(2).toLowerCase()
				domNode.addEventListener(enentName, element.props[key])
			}
		})
		const children = element.props.children || [];
		children.forEach(child => {

			domNode.appendChild(createDomNode(child));
		});

		return domNode;
	}

	function render(element, container) {
		hookIndex = 0;
		rootElement = element;
		rootContainer = container;

		container.innerHTML = "";
		container.appendChild(createDomNode(element));
	}

	function renderApp() {
		hookIndex = 0;	
		render(rootElement, rootContainer);
	}

	return {
		createElement,
		render,
		useState,
	};

})();