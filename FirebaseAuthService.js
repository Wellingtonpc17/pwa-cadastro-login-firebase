// FirebaseAuthService.js
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

export default class FirebaseAuthService {
    #auth;
    constructor(auth) {
        this.#auth = auth;
    }

    // Função para tratar os erros do Firebase e retornar mensagens amigáveis
    tratarErroFirebase(error) {
        switch (error.code) {
            case 'auth/email-already-in-use':
                return 'Este e-mail já está em uso.';
            case 'auth/invalid-email':
                return 'O formato do e-mail é inválido.';
            case 'auth/weak-password':
                return 'A senha deve ter pelo menos 6 caracteres.';
            case 'auth/user-not-found':
                return 'Usuário não cadastrado. Por favor, faça o cadastro.';
            case 'auth/wrong-password':
                return 'Senha incorreta.';
            case 'auth/invalid-login-credentials':
                return 'Usuário não cadastrado ou senha inválida.';
            default:
                console.error("Erro Firebase:", error.message);
                return 'Erro de autenticação: ' + error.message;
        }
    }

    // Cria usuário com e-mail e senha
    async criarUsuarioComEmailESenha(email, senha) {
        try {
            return await createUserWithEmailAndPassword(this.#auth, email, senha);
        } catch (error) {
            throw new Error(this.tratarErroFirebase(error));
        }
    }

    // Faz login com e-mail e senha
    async loginComEmailESenha(email, senha) {
        try {
            return await signInWithEmailAndPassword(this.#auth, email, senha);
        } catch (error) {
            throw new Error(this.tratarErroFirebase(error));
        }
    }

    // Faz logout
    async sair() {
        return await signOut(this.#auth);
    }

    // Retorna o usuário atual logado
    getUsuarioAtual() {
        return this.#auth.currentUser;
    }
}
