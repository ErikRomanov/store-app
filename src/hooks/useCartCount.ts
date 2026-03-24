export default function useCartCount(){
    const context = useContext(CartContext);

    if(!context) {
        throw new Error("useCartContext should be used inside CartProvider");
    }
    const { count, setCount} = context;

    function increment()
    return {increment, decrement, clear, count}
}