const changeText = () =>{
  if(document.querySelector("#myheader").innerHTML != "Programming Class"){
    document.querySelector("#myheader").innerHTML = "Programming Class";
    document.querySelector("#name").value = "Name";
    document.querySelector("#email").value = "Enter Email";
    document.querySelector("#myheader").style.background = "purple";



  }else{
    (document.querySelector("#myheader").innerHTML = "JS For Beginners")
    document.querySelector("#name").value = " ";
    document.querySelector("#email").value = " ";
    document.querySelector("#myheader").style.background = "#ccc";

  }
}


document.querySelector(`#myheader`).addEventListener(`click` , (event)=>{
    changeText();
})

const name = document.querySelector("#name")
const email =  document.querySelector("#email")



// validation of data input 
// the first method in my book for story javascript

const validationProcess = () =>{
    if(document.querySelector("#name").value.length < 7 || document.querySelector("#email").value.length < 10){
        document.querySelector(".btn").style.background = "red";

        document.querySelector(".btn").setAttribute(`Disabled`, ` `);

        document.querySelector(".msg").innerText = `Invalid Character`;
    }else{
         document.querySelector(".btn").style.background = "Blue";

         document.querySelector(".btn").removeAttribute(`Disabled`);

         document.querySelector(".msg").innerText = ``;
    }
}

document.querySelector(".adduser").addEventListener(`click`,(e)=>{
    document.querySelector(".btn").style.background = "Blue";
});


name.addEventListener(`input` , (e)=>{
    validationProcess();
})

email.addEventListener(`input` , (e)=>{
    validationProcess();
})











