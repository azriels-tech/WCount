let res = document.getElementById('result')
const addbtn = document.getElementById('add')
const minbtn = document.getElementById('min')
const reset = document.getElementById('reset')

let counter = 0

addbtn.addEventListener("click", function(){
	counter++;
	res.value = counter;
})

reset.addEventListener("click", function(){
	counter = 0
	res.value = counter;
})

minbtn.addEventListener("click", function(){
	counter--;
	res.value = counter;
})