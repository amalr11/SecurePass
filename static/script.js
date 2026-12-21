const lengthSlider=document.getElementById("length");
const lengthvalue=document.getElementById("length-value");
lengthSlider.addEventListener("input",function(){
    lengthvalue.textContent=lengthSlider.value;
});

const generateBtn=document.getElementById("generate-btn");
const passwordBox=document.getElementById("password");
const message=document.getElementById("message");

generateBtn.addEventListener("click",async function(){
    const params=new URLSearchParams({
      length:lengthSlider.value,
      upper:document.getElementById("upper").ariaChecked,
      lower:document.getElementById("lower").checked,
      digits:document.getElementById("digits").checked,
      symbols:document.getElementById("symbols").checked  
    });
    const response =await fetch("/generate?"+params);
    const data=await response.json();

    if(response.ok){
        passwordBox.value=data.password;
        message.textContent="";
    }else{
        passwordBox.value="";
        message.textContent=data.error;
    }
});