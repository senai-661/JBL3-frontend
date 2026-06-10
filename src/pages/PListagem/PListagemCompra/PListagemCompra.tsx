import { type JSX } from "react";
import Navegacao from "../../../components/Navegacao/Navegacao";
import ListagemCompra from "../../../components/Listagens/ListagemCompra/ListagemCompra";
import { Rodape } from "../../../components/Rodape/Rodape";

function PListagemCompra(): JSX.Element {
    return (
        <div className="min-h-screen flex flex-col">
            <Navegacao />
            <ListagemCompra />
            <Rodape />
        </div>
    );
}

export default PListagemCompra;