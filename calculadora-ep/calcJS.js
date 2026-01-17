function soma(){
	n1=document.calc.num1.value;
	n2=document.calc.num2.value;
	soma=parseInt(n1)+parseInt(n2);
	alert(n1+" + " +n2+ " = "+soma);
}
function divicao(){
	n1=document.calc.num1.value;
	n2=document.calc.num2.value;
	divicao=parseInt(n1)/parseInt(n2);
	alert(n1+" / " +n2+ " = "+divicao);
}
function diminuicao(){
	n1=document.calc.num1.value;
	n2=document.calc.num2.value;
	diminuicao=parseInt(n1)-parseInt(n2);
	alert(n1+" - " +n2+ " = "+diminuicao);
}
function multiplicacao(){
	n1=document.calc.num1.value;
	n2=document.calc.num2.value;
    multiplicacao=parseInt(n1)*parseInt(n2);
	alert(n1+" x " +n2+ " = "+multiplicacao);
}