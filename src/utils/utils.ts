import { toast } from "react-toastify";


export const notification = (text: string, type: "error" | "success", time:number = 5000) => {

    if (type === "success") {
            toast.success(text, {
                position: "top-center",
                autoClose: time,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "colored"
        });
    } 

    if (type === "error") {
        toast.error(text, {
            position: "top-center",
            autoClose: time,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored"
        });
    }

    // if (type === "warning")
    //     toast.warn('🦄 Wow so easy!', {
    //         position: "top-right",
    //         autoClose: 5000,
    //         hideProgressBar: false,
    //         closeOnClick: false,
    //         pauseOnHover: true,
    //         draggable: true,
    //         progress: undefined,
    //         theme: "light",
    //         transition: Bounce,
    //     });
}