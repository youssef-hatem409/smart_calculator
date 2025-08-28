document.querySelector('.result').addEventListener('click',calculator);
document.querySelector('.btn_delete').addEventListener('click',clear);

function clear(){

	document.querySelectorAll('input')[0].value= "";
	document.querySelectorAll('input')[1].value= "";
	document.querySelector('select').value="Select the Operation";
	document.querySelector('div h1').innerHTML="";

}

function calculator(){


	var firstNum=document.querySelectorAll('input')[0].value;
	var secondNum=document.querySelectorAll('input')[1].value;
	var items=document.querySelector('select').value;
	var errorMessageParagraph=document.querySelector('form p');

	if(firstNum=="" ||secondNum==""||items=="Select the Operation"){
		if(!errorMessageParagraph){
						var errorMsg=document.createElement('p');
						errorMsg.innerHTML="! please,You must filled all button  ";
						errorMsg.style.cssText="background-color:red; text-align:center; width:30%; color:white; padding:10px; margin:auto;margin-top:5px;border:3px solid white";
						document.querySelector('form').appendChild(errorMsg);
					}

		}

			else{
				if(errorMessageParagraph){
								errorMessageParagraph.remove();
	
	
							}

				if(items=="sum"){

							var result=parseFloat(firstNum)+parseFloat(secondNum);

					}else if(items=="sub"){
	
								var result=firstNum-secondNum;

					}else if(items=="mul"){

								var result=firstNum*secondNum;

					}else if(items=="div"){	
	
								var result=firstNum/secondNum;
							}

				document.querySelector('div h1').innerHTML=result;
	

	
				}
}
