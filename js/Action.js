function btt_navbar(){

  let nav = document.getElementById("nav");

  if(nav.className == "navbar"){

    nav.className += " responsive";
  }else{
    
    nav.className = "navbar";
  }
}

var Tab = document.getElementById("js");

Tab.addEventListener('input', function(){
    Tab.style.display = "block";
})
        function validarFormulario(){
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefone = document.getElementById('telefone').value.trim();
            const idade = document.getElementById('idade').value.trim();
            const mensagem = document.getElementById('mensagem');

            //mensagem.innerHTML = '';
            mensagem.className = '';

            if(!nome || !email || !telefone || !idade){
                mensagem.className = 'error';
                alert("Todos campos são obrigatórios");
            }
            else{
                mensagem.className = 'success';
                alert("Formulário enviado com sucesso!!");
                
            }
        }