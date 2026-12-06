import '../editOrder.css'
import editOrder from '../../../Requisitions/editOrder'
export default function SnacksEdit({ order, section }) {
    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)
        const order_name = formData.get('orderName')
        const snacks = formData.getAll('snacks')

        await editOrder(order_name, { snacks })

    }
    return (
        <>
            <section className={`editOrder flex-col gap-2.5 items-center justify-center w-full h-screen ${section == 'editSnacks' ? 'flex' : 'hidden'}`}>
                <header>

                    <h1>Editar a escolha do lanche em combo etc</h1>
                    <p>preenche os inputs e edita</p>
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
                    <select name="snacks" id="SelectSnacksForTheCombo" multiple size="6">
                        {order.length === 0 ? (
                            <option value="" disabled>Nenhum pedido disponível</option>
                        ) : (
                            order.map((item, index) => (
                                <option key={item?.Id ?? item?.id ?? index} value={item?.Id ?? item?.id ?? ""}>
                                    {item?.Name ?? item?.name ?? item?.Nome ?? "Pedido sem nome"}
                                </option>
                            ))
                        )}
                    </select>
                    <button type="submit">Edit</button>
                </form>
            </section>
        </>
    )
}