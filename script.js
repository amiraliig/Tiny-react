const TinyReact = (function (){
	function createElement(type,props,...children){
		return {
			type,
			props:{
				...(props||{}),
				children :children.flat(),
			},
		};
	}
	function createDomNode(element){
		if(typeof element === "string" || typeof element === "number"){
			return document.createTextNode(element);
		}
		const domNode = document.createElement(element.type);
		Object.keys(element.props).forEach((key)=>{
			if(key === "children") return ;
			if(key.startsWith("on")){
				const eventName = key.slice(2).toLowerCase();
				domNode.addEventListener(eventName,element.props[key]);
			}else{
				domNode[key] = element.props[key];
			}
		});
		const children = element.props.children || [];
		children.forEach((child)=>{
			const childNode = createDomNode(child);
			domNode.appendChild(childNode);
		});
		return domNode;
	};
	function render(element,container){
		container.innerHTML = "";
		const domNode = createDomNode(element);
		container.appendChild(domNode);
	}
		return {
			createElement,
			render,
		};
	})();

