import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postUser } from "../axios/axios";

export const useApp = () => {
    const [data, setData] = useState({ name: '', email: '' });
    const [message, setMessage] = useState({ text: "", type: "" });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const valueInput = (e) => setData({ ...data, [e.target.name]: e.target.value });

    const addUser = async (e) => {
        e.preventDefault();
        if (loading) return; // Bloqueia duplo envio

        setLoading(true);
        setMessage({ text: "", type: "" });

        try {
            const response = await postUser(data);
            setMessage({ text: response.data.mensagem, type: "success" });
            setData({ name: '', email: '' });

            // Redireciona automaticamente para a listagem após 1.2s
            setTimeout(() => {
                navigate('/listar');
            }, 1200);
        } catch (error) {
            setLoading(false);
            if (error.response) {
                setMessage({
                    text: error.response.data.mensagem || "Erro: Verifique os campos preenchidos!",
                    type: "error"
                });
            } else {
                setMessage({ text: "Erro: Tente novamente mais tarde!", type: "error" });
            }
        }
    };

    return { data, message, loading, addUser, valueInput };
};
