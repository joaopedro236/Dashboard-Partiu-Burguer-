import '../editOrder.css'
import editOrder from '../../../Requisitions/editOrder'
export default function snacksEdit({ order, section }) {
    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)
        const order_name = formData.get('orderName')
        const snack = formData.get('snacks')

        await editOrder(order_name, { snacks: snack })

    }
    return (
        <>
            <section className={`snackEdit flex-col gap-2.5 items-center justify-center w-full h-screen ${section == 'editSnacks' ? 'flex' : 'hidden'}`}>
                <header>

                    <h1>Editar a escolha do lanche em combo etc</h1>
                    <p>preenche os inputs e edita</p>
                </header>
                <form onSubmit={handleSubmit}>

                    <select name="orderName" required>
                        {order?.map((orderMap, index) => (
                            <option key={index} value={orderMap.Name}>
                                {orderMap.name})
                            </option>
                        ))}
                    </select>
                    <label htmlFor="SelectSnacksForTheCombo">Selecionar lanches para o combo</label>
                    <select name="snacks" id="SelectSnacksForTheCombo" multiple>
                        {order.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                    <button type="submit">Edit</button>
                </form>
            </section>
        </>
    )
}