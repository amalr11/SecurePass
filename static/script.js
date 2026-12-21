const lengthSlider=document.getElementById("length");
const lengthvalue=document.getElementById("length-value");
lengthSlider.addEventListener("input",function(){
    lengthvalue.textContent=lengthSlider.value;
    updateStrength();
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
        updateStrength();
    }else{
        passwordBox.value="";
        message.textContent=data.error;
    }
});

const copyBtn=document.getElementById("copy-btn");
copyBtn.addEventListener("click",async function(){
    if(passwordBox.value===""){
        message.textContent="Generate a Password first";
        return;
    }

    try{
        await navigator.clipboard.writeText(passwordBox.value);
        copyBtn.textContent="Copied!";
        setTimeout(function(){
            copyBtn.textContent="Copy";
        },1500);
    }catch(error){
        message.textContent="Could not copy ,Select the text and press Ctrl+C";
    }
});

function updateStrength(){
    let poolSize=0;
    if(document.getElementById("upper").checked) poolSize+=26;
    if(document.getElementById("lower").checked) poolSize+=26;
    if(document.getElementById("digits").checked) poolSize+=10;
    if(document.getElementById("symbols").checked) poolSize+=10;
    if(poolSize===0){
        document.getElementById("strength-bar").style.width="0%";
        document.getElementById("strength-text").textContent="Select at least one character type";
        return;
    }

    const bits=lengthSlider.value*Math.log2(poolSize);

    let label,color,percent;
    if (bits<40){
        label="Weak";color="#ef4444";percent=25;
    }else if(bits<60){
        label="Fair";color="#f59e0b";percent=50;
}else if(bits<80){
    label="Strong";color="#22c55e";percent=75;
}else{
    label="Very Strong";color="#10b981";percent=100;
}

document.getElementById("strength-bar").style.width=percent+"%";
document.getElementById("strength-bar").style.backgroundColor=color;
document.getElementById("strength-text").textContent=label+"("+Math.round(bits)+" bits)";
}
document.getElementById("upper").addEventListener("change",updateStrength);
document.getElementById("lower").addEventListener("change",updateStrength);
document.getElementById("digits").addEventListener("change",updateStrength);
document.getElementById("symbols").addEventListener("change",updateStrength);
updateStrength();