import "./createOrder.css"
import { useState } from "react"
import createOrderRequisition from "../../Requisitions/createOrder"

export default function CreateOrder({section,order}){
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        const form = e.currentTarget
        const resultInputs = new FormData(form)

        const created = await createOrderRequisition(setLoading, resultInputs)

        if (created) {
            form.reset()
        }
    }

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
                    <option value="Artesanal">Artesanal</option>
                    <option value="Tradicional">Tradicional</option>
                    <option value="Porção">Porção</option>
                    <option value="Bebida">Bebida</option>
                    <option value="Combo Artesanal">Combo Artesanal</option>
                    <option value="Combo Tradicional">Combo Tradicional</option>
                </select>

                <label htmlFor="description">Descrição do pedido</label>
                <textarea name="description" id="description" placeholder="Sua descrição" required></textarea>
                <label htmlFor="SelectSnacksForTheCombo">Selecionar lanches para o combo</label>
                <select name="snacks" id="SelectSnacksForTheCombo" multiple size="6">
                    {order.length === 0 ? (
                        <option value="" disabled>Nenhum pedido disponível</option>
                    ) : (
                        order.map((item, index) => {
                            const itemId = item?.Id ?? item?.id ?? item?.ID
                            const itemName = item?.Name ?? item?.name ?? item?.Nome

                            return (
                                <option key={itemId ?? index} value={itemId ?? ""}>
                                    {itemName || "Pedido sem nome"}
                                </option>
                            )
                        })
                    )}
                </select>
                <button type="submit" disabled={loading}>{loading ? "Carregando" : "Enviar"}</button>
            </form>
        </section>
        </>
    )
}
