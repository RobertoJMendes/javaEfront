import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { selectUserAxios, updateUserAxios } from "../axios/axios";

export const useEditar = () => {
    const [data, setData] = useState({ id: "", name: "", email: "" });
    const [message, setMessage] = useState({ text: "", type: "" });
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const getUser = async () => {
            if (!id) {
                setMessage({ text: "Erro: Usuário não encontrado!", type: "error" });
                return;
            }

            try {
                const response = await selectUserAxios(id);
                setData(response.data.user);
            } catch (error) {
                if (error.response) {
                    setMessage({
                        text: error.response.data.mensagem || "Erro ao carregar usuário!",
                        type: "error"
                    });
                } else {
                    setMessage({ text: "Erro: Tente novamente mais tarde!", type: "error" });
                }
            }
        };

        getUser();
    }, [id]);

    const valueInput = (e) => setData({ ...data, [e.target.name]: e.target.value });

    const editUser = async (e) => {
        e.preventDefault();
        if (loading) return;

        setLoading(true);
        setMessage({ text: "", type: "" });

        try {
            const response = await updateUserAxios(data);
            setMessage({ text: response.data.mensagem, type: "success" });

            // Redireciona automaticamente para a listagem após 1.2s
            setTimeout(() => {
                navigate('/listar');
            }, 1200);
        } catch (error) {
            setLoading(false);
            if (error.response) {
                setMessage({
                    text: error.response.data.mensagem || "Erro: Verifique os dados informados!",
                    type: "error"
                });
            } else {
                setMessage({ text: "Erro: Tente novamente mais tarde!", type: "error" });
            }
        }
    };

    return { data, message, loading, valueInput, editUser };
};
