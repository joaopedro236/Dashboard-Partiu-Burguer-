import "./createOrder.css"
import { useState } from "react"
import createOrderRequisition from "../../Requisitions/createOrder"

export default function CreateOrder({section,order}){
    const [loading, setLoading] = useState(false)
    const [snacksOpen, setSnacksOpen] = useState(false)
    const [selectedSnacks, setSelectedSnacks] = useState([])
    const [type, setType] = useState("")
    const handleSubmit = async (e) => {
        e.preventDefault()
        const form = e.currentTarget
        const resultInputs = new FormData(form)
        resultInputs.delete("snacks")
        selectedSnacks.forEach((snackId) => resultInputs.append("snacks", snackId))
        if (!resultInputs.get("QuantityOfSnacks")) {
            resultInputs.delete("QuantityOfSnacks")
        }

        const created = await createOrderRequisition(setLoading, resultInputs)

        if (created) {
            form.reset()
            setSelectedSnacks([])
            setSnacksOpen(false)
        }
    }

    const toggleSnack = (itemId) => {
        setSelectedSnacks((current) =>
            current.includes(itemId)
                ? current.filter((id) => id !== itemId)
                : [...current, itemId]
        )
    }

    const selectedNames = order
        .filter((item) => selectedSnacks.includes(String(item?.Id ?? item?.id ?? item?.ID)))
        .map((item) => item?.Name ?? item?.name ?? item?.Nome)

    return(
        <>
        <section className={`CreateOrder flex ${section == "createOrder" ? "" : "hidden!"} flex-col gap-1 w-full `}>
            <header className="flex w-full flex-col pt-1">
                <h1>Criação de Pedidos</h1>
                <p>Aqui é aonde cria os pedidos, preenche os inputs e envia.</p>
            </header>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Nome do pedido</label>
                <input type="text" name="name" id="name" placeholder="Nome do pedido" required />

                <label htmlFor="price">Preço do pedido</label>
                <input type="number" name="price" id="price" step="any" min="0" placeholder="Preço do pedido" required />

                <label htmlFor="file">Imagem do pedido</label>
                <input type="file" name="image" id="file" accept="image/*" placeholder="imagem do pedido" required />

                <label htmlFor="type">Tipo</label>
                <select name="type" id="type" required>
                    <option value="Artesanal" onclick={() => setType("Artesanal")}>Artesanal</option>
                    <option value="Tradicional" onclick={() => setType("Tradicional")}>Tradicional</option>
                    <option value="Porção" onclick={() => setType("Porção")}>Porção</option>
                    <option value="Bebida" onclick={() => setType("Bebida")}>Bebida</option>
                    <option value="Combo Artesanal" onclick={() => setType("Combo Artesanal")}>Combo Artesanal</option>
                    <option value="Combo Tradicional" onclick={() => setType("Combo Tradicional")}>Combo Tradicional</option>
                </select>

                <label htmlFor="description">Descrição do pedido</label>
                <textarea name="description" id="description" placeholder="Sua descrição" required></textarea>
                <p className={`text-sm text-red-600 ${type === "Combo Artesanal" || type === "Combo Tradicional" ? "block" : "hidden!"}`}>Não é obrigatorio preencher a partir daqui</p>
                <label htmlFor="SelectSnacksForTheCombo" className={`${type === "Combo Artesanal" || type === "Combo Tradicional" ? "block" : "hidden!"}`}>Selecionar lanches para o combo</label>
                <div   className={`snackSelect ${type === "Combo Artesanal" || type === "Combo Tradicional" ? "block" : "hidden!"}`} id="SelectSnacksForTheCombo">
                    <button
                        type="button"
                        className="snackSelectControl"
                        aria-expanded={snacksOpen}
                        onClick={() => setSnacksOpen((open) => !open)}
                    >
                        <span>{selectedNames.length ? selectedNames.join(", ") : "Selecionar lanches"}</span>
                        <span aria-hidden="true">{snacksOpen ? "▲" : "▼"}</span>
                    </button>
                    {snacksOpen && (
                        <div className="snackSelectOptions">
                            {order.length === 0 ? (
                                <p>Nenhum pedido disponível</p>
                            ) : (
                                order.map((item, index) => {
                                    const itemId = String(item?.Id ?? item?.id ?? item?.ID ?? index)
                                    const itemName = item?.Name ?? item?.name ?? item?.Nome ?? "Pedido sem nome"

                                    return (
                                        <label className="snackOption" key={itemId}>
                                            <input
                                                type="checkbox"
                                                name="snacks"
                                                value={itemId}
                                                checked={selectedSnacks.includes(itemId)}
                                                onChange={() => toggleSnack(itemId)}
                                            />
                                            <span>{itemName}</span>
                                        </label>
                                    )
                                })
                            )}
                        </div>
                    )}
                </div>
                <label htmlFor='QuantityOfSnacks' className={`${type === "Combo Artesanal" || type === "Combo Tradicional" ? "block" : "hidden!"}`}>Quantidade de lanche pra selecionar no combo</label>
                <input type="number" name="QuantityOfSnacks" className={`${type === "Combo Artesanal" || type === "Combo Tradicional" ? "block" : "hidden!"}`} id="QuantityOfSnacks" placeholder="Digite a quantidade de lanches que pode ser selecionado no combo"/>
                <button type="submit" disabled={loading}>{loading ? "Carregando" : "Enviar"}</button>
            </form>
        </section>
        </>
    )
}
