import '../editOrder.css'
import editOrder from '../../../Requisitions/editOrder'
import { useState } from 'react'

export default function SnacksEdit({ order, section }) {
    const [snacksOpen, setSnacksOpen] = useState(false)
    const [selectedSnacks, setSelectedSnacks] = useState([])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const form = e.currentTarget
        const formData = new FormData(form)
        const order_name = formData.get('orderName')
        const snacks = selectedSnacks
        const quantityValue = formData.get('QuantityOfSnacks')
        const quantityOfSnacks = quantityValue ? Number(quantityValue) : null
        const updates = quantityOfSnacks !== null
            ? { snacks, QuantityOfSnacks: quantityOfSnacks }
            : { snacks }

        if (await editOrder(order_name, updates)) {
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

    return (
        <>
            <section className={`editOrder flex-col gap-2.5 items-center justify-center w-full h-screen ${section == 'editSnacks' ? 'flex' : 'hidden'}`}>
                <header>
                    <h1>Editar opções do combo</h1>
                    <p>Selecione os lanches e a quantidade permitida no combo</p>
                </header>
                <form onSubmit={handleSubmit}>
                    <select name="orderName" required>
                        {order?.map((orderMap) => (
                            <option key={orderMap?.Id ?? orderMap?.id} value={orderMap?.Name ?? orderMap?.name}>
                                {orderMap?.Name ?? orderMap?.name ?? "Pedido sem nome"}
                            </option>
                        ))}
                    </select>
                    <label htmlFor="SelectSnacksForTheCombo">Selecionar lanches para o combo</label>
                    <div className="snackSelect" id="SelectSnacksForTheCombo">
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
                    <label htmlFor="QuantityOfSnacks">Quantidade de lanches permitida</label>
                    <input
                        type="number"
                        name="QuantityOfSnacks"
                        id="QuantityOfSnacks"
                        min="1"
                        step="1"
                        placeholder="Quantidade de lanches"
                    />
                    <button type="submit">Editar</button>
                </form>
            </section>
        </>
    )
}