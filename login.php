<?php
$usuario = $_POST['usuario'] ?? '';
$senha = $_POST['senha'] ?? '';

$usuario_correto = "admin";
$senha_correta = "1234";

if ($usuario === $usuario_correto && $senha === $senha_correta) {
    echo "Login realizado com sucesso";

    session_start();
    $_SESSION['logado'] = true;
} else {
    echo "Usuário ou senha incorretos";
}
?>
