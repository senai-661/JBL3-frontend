import { type JSX } from "react";
import { Menubar } from 'primereact/menubar';
import type { MenuItem } from 'primereact/menuitem';
import { Avatar } from 'primereact/avatar';

interface CustomMenuItem extends MenuItem {
    badge?: number;
    shortcut?: string;
    items?: CustomMenuItem[] | undefined;
}

function Navegacao(): JSX.Element {
    const items: CustomMenuItem[] = [
        {
            label: 'Inicio',
            icon: 'pi pi-home',
            className: 'm-5 text-white text-lg',
            url: "/"
        },
        {
            label: 'Medicamentos',
            icon: 'pi pi-star',
            className: 'm-5 text-white text-lg',
            url: "#"
        },
        {
            label: 'Produtos',
            icon: 'pi pi-star',
            className: 'm-5 text-white text-lg',
            url: "#"
        },
        {
            label: 'Contato',
            icon: 'pi pi-star',
            className: 'm-5 text-white text-lg',
            url: "#"   
        }
    ];

    const start = (
        <div className="flex align-items-center gap-2">
            <Avatar
                image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                shape="circle"
                className="mr-2 !w-[25%] !h-[25%]"
            />
            <p className="text-white content-center pr-[0.5rem]">Farmácia Popular</p>
        </div>
    );

    const end = (
        <div className="flex align-items-center gap-2">
            <p className="text-white content-center pr-[0.5rem]">Amy Elsner</p>
            <Avatar
                image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png"
                shape="circle"
                className="mr-10 !w-[25%] !h-[25%]"
            />
        </div>
    );

    return (
        <header className="card h-[12vh] bg-slate-700 content-center">
            <Menubar 
                model={items} 
                start={start} 
                end={end} 
            />
        </header>
    );
}

export default Navegacao;