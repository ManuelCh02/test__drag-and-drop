const dragZone = document.querySelector('.dragZone')

dragZone.addEventListener('dragover', (e) => {
    e.preventDefault() // Prevent file from being opened
    dragZone.classList.add('dragZone--active')
})

dragZone.addEventListener('dragleave', (e) => {
    e.preventDefault()
    dragZone.classList.remove('dragZone--active')
})

dragZone.addEventListener('drop', dropHandler)

function dropHandler(e) {
    console.log('FIles dropped')

    e.preventDefault()

    if(e.dataTransfer.items) {
        [...e.dataTransfer.items].forEach((item, i) => {
            if(item.kind === "file") {
                const file = item.getAsFile() // returns the drag data item's file object (if the item is a file, if isn't it'll return null)
                console.log(`file[${i}].name = ${file.name}`);
            }
        })
    } else {
        [...e.dataTransfer.files].forEach((file, i) => {
            console.log(`file[${i}].name = ${file.name}`)
        })
    }
}