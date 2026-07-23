document.getElementById('').addEventListener('submit', async (e) => {
    e.preventDefault();

    try {
        // car name
        const car_name = document.getElementById('carName').value;

        // image
        const image_input = document.getElementById('carImage');
        const image_file = image_input.files[0];

        const formData = new FormData();
        formData.append('car_name', car_name);

        if (image_file) {
            formData.append('image_url', image_file);
        }

        const response = await fetch('/api/add_car', {
            method: 'POST',
            body: formData
        });

        if (response.ok) {
            window.location.href = "/add_car";
        } else {
            const errorData = await response.json();
            alert("Failed to add image to db" + errorData.error);
        }
    } catch (err) {
        console.error("Error: ", err);
    }

})


function previewImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('imagePreview').src = e.target.result;
            document.getElementById('uploadPrompt').classList.add('hidden');
            document.getElementById('previewContainer').classList.remove('hidden');
        }
        reader.readAsDataURL(file);
    }
}
