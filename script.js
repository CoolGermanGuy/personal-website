const commands = {
	print: function(text){
		console.log(text)
	},
	test: function(){
		console.log("TEST TEST TEST")
	},
}


window.addEventListener("DOMContentLoaded", (event) => {
  	const inputbar = document.getElementById("inputbar");
	inputbar.addEventListener("input", (e) => {
		console.log(inputbar.value)
	});
	inputbar.addEventListener("change", (e) => {
		
	})
});
