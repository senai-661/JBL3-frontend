import { type JSX } from "react";
import Navegacao from "../../../components/Navegacao/Navegacao";
import DetalheCliente from "../../../components/Listagens/DetalhesCliente/DetalheCliente";
import { Rodape } from "../../../components/Rodape/Rodape";
import { useParams } from "react-router-dom";

function PDetalheCliente(): JSX.Element {
    const { id_cliente } = useParams();  

    return (
        <div className="min-h-screen flex flex-col">
            <Navegacao />
            <DetalheCliente id_cliente={Number(id_cliente)} />  {/* Envia o ID para o componente */}
            <Rodape />
        </div>
    );
}

export default PDetalheCliente;