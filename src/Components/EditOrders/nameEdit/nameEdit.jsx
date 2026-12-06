import '../editOrder.css'
import editOrder from '../../../Requisitions/editOrder'
export default function nameEdit( { order,section }) {
    const handleSubmit = async (e) => {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)
    const order_name = formData.get('orderName')
    const name = formData.get('editName')

    if (await editOrder(order_name, { name })) {
        form.reset()
    }

}
    return (
        <>
            <section className={`editOrder ${section == 'editName' ? 'flex' : 'hidden'} gap-2.5 flex-col items-center justify-center w-full h-screen`}>
                <header>

                    <h1>Editar o nome</h1>
                    <p>preenche os inputs e edita</p>
                </header>
                <form onSubmit={handleSubmit}>

                    <select name="orderName" required>
                        {order?.map((orderMap, index) => (
                            <option key={index} value={orderMap.Name}>
                                {orderMap.Name}
                            </option>
                        ))}
                    </select>
                    <input type="text"placeholder='Trocar de nome' name='editName'/>
                    <button type="submit">Edit</button>
                </form>
            </section>
        </>
    )
}