let res = document.getElementById('result')
const addbtn = document.getElementById('add')
const minbtn = document.getElementById('min')
const reset = document.getElementById('reset')

addbtn.addEventListener("click", function(){
	res.value = 1;
})

reset.addEventListener("click", function(){
	res.value = 0;
})