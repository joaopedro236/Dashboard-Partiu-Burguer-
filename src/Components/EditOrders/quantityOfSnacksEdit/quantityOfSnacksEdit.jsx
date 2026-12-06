import '../editOrder.css'
import editOrder from '../../../Requisitions/editOrder'

export default function QuantityOfSnacksEdit({ order, section }) {
    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)
        const orderName = formData.get('orderName')
        const quantityOfSnacks = Number(formData.get('quantityOfSnacks'))

        await editOrder(orderName, { QuantityOfSnacks: quantityOfSnacks })
    }

    return (
        <section className={`editOrder ${section == 'editQuantityOfSnacks' ? 'flex' : 'hidden'} gap-2.5 flex-col items-center justify-center w-full h-screen`}>
            <header>
                <h1>Editar quantidade de lanches</h1>
                <p>Informe a quantidade de lanches permitida no combo</p>
            </header>

            <form onSubmit={handleSubmit}>
                <select name="orderName" required>
                    {order?.map((orderMap, index) => (
                        <option key={orderMap?.Id ?? index} value={orderMap?.Name}>
                            {orderMap?.Name ?? "Pedido sem nome"}
                        </option>
                    ))}
                </select>

                <input
                    type="number"
                    name="quantityOfSnacks"
                    min="1"
                    step="1"
                    placeholder="Quantidade de lanches"
                    required
                />
                <button type="submit">Editar</button>
            </form>
        </section>
    )
}
