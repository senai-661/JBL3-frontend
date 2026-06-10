import { useEffect, useState, type JSX } from "react";
import { Card } from "primereact/card";
import { Skeleton } from "primereact/skeleton";
import { Tag } from "primereact/tag";
import { Divider } from "primereact/divider";
import { Message } from "primereact/message";
import CompraRequests from "../../../fetch/CompraRequests";
import type { CompraDTO } from "../../../dto/CompraDTO";
import { useNavigate } from "react-router-dom";

interface DetalheCompraProps {
    id_compra: number;
}


function DetalheCompra({ id_compra }: DetalheCompraProps): JSX.Element {
    const [compra, setCompra] = useState<CompraDTO | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function buscarDados() {
            setLoading(true);
            setError(null);

            try {
                const dados = await CompraRequests.get(id_compra);
                if (dados) {
                    setCompra(dados);
                } else {
                    setError("Compra não encontrada.");
                }
            } catch (err) {
                console.error("Erro ao carregar detalhes da compra:", err);
                setError("Ocorreu um erro ao buscar as informações da compra.");
            } finally {
                setLoading(false);
            }
        }

        buscarDados();
    }, [id_compra]);

    // Renderização do estado de carregamento (Skeleton)
    if (loading) {
        return (
            <Card className="shadow-4">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                        <Skeleton shape="circle" size="4rem"></Skeleton>
                        <div className="flex-1">
                            <Skeleton width="60%" height="2rem" className="mb-2"></Skeleton>
                            <Skeleton width="40%"></Skeleton>
                        </div>
                    </div>
                    <Divider />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i}>
                                <Skeleton width="30%" className="mb-2"></Skeleton>
                                <Skeleton width="80%" height="1.5rem"></Skeleton>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
        );
    }

    // Renderização do estado de erro
    if (error || !compra) {
        return (
            <div className="flex justify-center p-4">
                <Message severity="error" text={error || "Erro desconhecido."} />
            </div>
        );
    }

    // Renderização dos detalhes da compra
    return (
        <main className="bg-gray-200 flex-1 py-6 sm:py-10 px-4 overflow-y-auto">
            <Card title={`Compra #${id_compra}`} className="shadow-lg animate-fade-in transition-all duration-300 w-full max-w-4xl p-4 sm:p-6 md:p-8 mx-auto font-bold text-xl">
                <div className="flex flex-col gap-2">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <span className="text-gray-500 font-medium tracking-tight">ID Compra</span>
                        <Tag value={`#${id_compra}`} severity="info" className="px-3 py-1" />
                    </div>

                    <Divider />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-2">
                        {/* Seção de Informações da Compra */}
                        <div className="flex flex-col gap-4">
                            <h3 className="text-lg font-semibold text-primary-700 flex items-center gap-2">
                                <i className="pi pi-shopping-cart text-blue-500"></i> Informações da Compra
                            </h3>
                            <div className="flex flex-col gap-3 ml-1 border-l-2 border-blue-50 relative pl-4">
                                <div className="flex flex-col">
                                    <span className="text-xs uppercase text-gray-400 font-bold tracking-wider">ID Cliente</span>
                                    <span className="text-gray-700 font-medium">{compra.idCliente}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs uppercase text-gray-400 font-bold tracking-wider">ID Produto</span>
                                    <span className="text-gray-700 font-medium break-all">{compra.idProduto}</span>
                                </div>
                            </div>
                        </div>

                        {/* Seção de Detalhes e Status */}
                        <div className="flex flex-col gap-4">
                            <h3 className="text-lg font-semibold text-primary-700 flex items-center gap-2">
                                <i className="pi pi-info-circle text-orange-500"></i> Detalhes e Status
                            </h3>
                            <div className="flex flex-col gap-3 ml-1 border-l-2 border-orange-50 relative pl-4">
                                <div className="flex flex-col">
                                    <span className="text-xs uppercase text-gray-400 font-bold tracking-wider">Data da Compra</span>
                                    <span className="text-gray-700 font-medium leading-relaxed">{compra.dataCompra?.toLocaleDateString() || "Não informado"}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs uppercase text-gray-400 font-bold tracking-wider">Preço Unitario</span>
                                    <span className="text-gray-700 font-medium leading-relaxed">R$ {compra.valorCompra?.toFixed(2) || "N/A"}</span>
                                </div>
                                 <div className="flex flex-col">
                                    <span className="text-xs uppercase text-gray-400 font-bold tracking-wider">Nome do Cliente</span>
                                    <span className="text-gray-700 font-medium leading-relaxed">{compra.nomeCliente ? compra.nomeCliente : "N/A"}</span>
                                </div>
                                   <div className="flex flex-col">
                                    <span className="text-xs uppercase text-gray-400 font-bold tracking-wider">Marca do Produto</span>
                                    <span className="text-gray-700 font-medium leading-relaxed">{compra.marcaProduto ? compra.marcaProduto : "N/A"}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
                .animate-fade-in {
                    animation: fadeIn 0.5s ease-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
            </Card>
            <div className="w-full max-w-4xl mx-auto mt-6 sm:mt-8">
                <button
                    className="w-full bg-slate-700 hover:bg-slate-500 text-white px-4 py-3 md:mb-2 rounded-md font-bold transition-all shadow-md active:scale-95"
                    onClick={() => navigate(`/atualizar/compra/${id_compra}`)}
                > 
                    Editar Compra
                </button>
                <button
                    className="w-full bg-white text-black hover:bg-slate-500 px-4 py-3 rounded-md font-bold transition-all shadow-md active:scale-95"
                    onClick={() => navigate(`/lista/compras`)}
                >
                    Voltar
                </button>
            </div>
        </main>
    );
}

export default DetalheCompra;