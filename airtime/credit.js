function generatecredit(){
   let creditmessage = document.createElement("h2");
   creditmessage.innerText = "dial *144# to check your credit balance";
   creditmessage.style.color = "blue";
   creditmessage.style.fontSize = "1.2em";
   creditmessage.style.fontFamily = "monospace";
   creditmessage.style.zIndex = "10";
   document.body.appendChild(creditmessage);
   alert("Airtime message generated");
}


   /*function getairtime(){
        let airtimemessage = document.createElement("h2");
        let code = '';
        for(let i = 0; i < 16; i++){
            code += Math.floor(Math.random() * 10);
        }
        airtimemessage.innerText = code;
        airtimemessage.style.color = "green";
        airtimemessage.style.fontSize = "1.2em";
        airtimemessage.style.fontFamily = "monospace";
        document.body.appendChild(airtimemessage);
        alert("airtime code generated");
   }*/
  function getairtime(){
         let airtimemessage = document.createElement("h2");
         let code = '';
         for (let i = 0; i < 16; i++){
            code += Math.floor(Math.random() * 10);
            if ((i % 4 === 3) && (i !== 15)) code += ' ';
         }
        airtimemessage.innerText = code;
        airtimemessage.style.color = "green";
        airtimemessage.style.fontSize = "1.2em";
        airtimemessage.style.fontFamily = "monospace";
        airtimemessage.style.zIndex = "10";
        document.body.appendChild(airtimemessage);
        alert("Dear customer, your free airtime codes is ready. Please click OK to view it.");
        
  }
 

    function generatecontact(){
        let contactmessage = document.createElement("h2");
        let contact = '';
        for(let i=0; i<8; i++){
            contact += Math.floor(Math.random() * 10);
        }
        contactmessage.innerText = '07' + contact;
        contactmessage.style.color = "purple";
        contactmessage.style.fontSize = "1.2em";
        contactmessage.style.fontFamily = "monospace";
        contactmessage.style.zIndex = "10";
        document.body.appendChild(contactmessage);
        alert("Dear customer, you have successfully generated your new contact. Please click OK to view it.");
    }

const body = document.getElementsByTagName("body")[0];
    function setcolor(color){
body.style.backgroundColor = color;
body.style.transition = "background-color 1s ease-in-out";
    }
    /*function setrandom(){
        const colors = ['Red', 'Blue', 'Green', 'Black', 'Purple', 'Yellow', 'Orange', 'Pink', 'Gray', 'Cyan'];
        const randomIndex = Math.floor(Math.random() * colors.length);
        body.style.backgroundColor = colors[randomIndex];
    }*/


    function setrandom(){
        const red = Math.floor(Math.random() * 256);
        const green = Math.floor(Math.random() * 256);
        const blue = Math.floor(Math.random() * 256);
        const randomColor = `rgb(${red}, ${green}, ${blue})`;
        body.style.backgroundColor = randomColor;
    }