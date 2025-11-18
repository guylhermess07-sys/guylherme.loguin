function fazerLogin() {
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    let formData = new FormData();
    formData.append("usuario", usuario);
    formData.append("senha", senha);

    fetch("login.php", {
        method: "POST",
        body: formData
    })
    .then(res => res.text())
    .then(txt => {
        document.getElementById("resposta").innerHTML = txt;

        if (txt.includes("sucesso")) {
            window.location.href = "painel.php"; // Redireciona após login
        }
    })
    .catch(err => {
        document.getElementById("resposta").innerHTML = "Erro no servidor.";
    });
}
