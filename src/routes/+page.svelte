<script>
    import { uploadFiles } from "$lib/data.remote";

</script>

<h3>Upload Two files</h3>

<form {...uploadFiles} enctype="multipart/form-data">
	<!-- form content goes here -->
    <label>
        Upload file 1
        <br />
        <input {...uploadFiles.fields.fileOne.as("file")} />
    </label>
    <br />
    <br />
    <br />
    <label>
        Upload file 2
        <br />
        <input {...uploadFiles.fields.fileTwo.as("file")} />
    </label>
    <br />
    <br />
    <br />
	<button>Upload!</button>
</form>