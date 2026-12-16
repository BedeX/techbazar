import Swal from 'sweetalert2'

const Toast = Swal.mixin({
    toast: true,
    position: "top",
    width: "auto",
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
})

export const toastSuccess = (title) => Toast.fire({ icon: "success", title })

export const toastError = (title) => Toast.fire({ icon: "error", title })
