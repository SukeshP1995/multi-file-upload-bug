import { form } from "$app/server"
import * as v from "valibot";

export const uploadFiles = form(
    v.object({
        fileOne: v.file(),
        fileTwo: v.file()
    }), async ({fileOne, fileTwo}) => {
        console.log(await fileOne.arrayBuffer());
        console.log(await fileTwo.arrayBuffer());
    })