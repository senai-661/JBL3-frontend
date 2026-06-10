import { type JSX } from "react";
import Navegacao from "../../../components/Navegacao/Navegacao";
import DetalheProduto from "../../../components/Listagens/DetalheProduto/DetalheProduto";
import { Rodape } from "../../../components/Rodape/Rodape";
import { useParams } from "react-router-dom";

function PDetalheProduto(): JSX.Element {
    const { id_produto } = useParams();  // Recebe o ID do registro acessado

    return (
        <div className="min-h-screen flex flex-col">
            <Navegacao />
            <DetalheProduto id_produto={Number(id_produto)} />  {/* Envia o ID para o componente */}
            <Rodape />
        </div>
    );
}

export default PDetalheProduto;