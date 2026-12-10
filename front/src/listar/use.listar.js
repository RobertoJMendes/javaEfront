import { useEffect, useState } from 'react';
import { deleteAxios, getUsersAxios } from "../axios/axios";

export const useListar = () => {
    const [data, setData] = useState([]);
    const [message, setMessage] = useState("");
    const [messageDelete, setMessageDelete] = useState("");
    const [deletingId, setDeletingId] = useState(null); // Controla qual botão está excluindo
    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    // Auto-dismiss: limpa a mensagem após 3 segundos
    const exibirMensagemTemporaria = (setter, texto) => {
        setter(texto);
        setTimeout(() => {
            setter("");
        }, 3000);
    };

    const getUsers = async (paginaAtual = 1) => {
        setPage(paginaAtual);

        try {
            const response = await getUsersAxios(paginaAtual);
            setData(response.data.users);
            setLastPage(response.data.paginacao.lastPage);
        } catch (error) {
            const msg = error.response?.data?.mensagem || "Erro: Tente mais tarde!";
            exibirMensagemTemporaria(setMessage, msg);
        }
    };

    const deleteUser = async (idUser) => {
        if (deletingId) return; // Evita clique duplo na exclusão
        setDeletingId(idUser);

        try {
            const response = await deleteAxios(idUser);
            exibirMensagemTemporaria(setMessageDelete, response.data.mensagem);

            const proximaPagina = data.length === 1 && page > 1 ? page - 1 : page;
            await getUsers(proximaPagina);
        } catch (error) {
            const msg = error.response?.data?.mensagem || "Erro: Tente novamente mais tarde!";
            exibirMensagemTemporaria(setMessageDelete, msg);
        } finally {
            setDeletingId(null);
        }
    };

    useEffect(() => {
        getUsers(1);
    }, []);

    return {
        data,
        message,
        messageDelete,
        deletingId,
        page,
        lastPage,
        getUsers,
        deleteUser
    };
};
