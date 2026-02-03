import { Request, Response } from "express"





interface UploadRequest extends Request{
   files:{
    logo?: Express.Multer.File[]
    mainpicture? : Express.Multer.File[]
   }

}


//@desc takes two images, a logo and main image, then watermarked it will the logo.
//@route POST /api/upload
//@access PUBLIC for now
export const uploadHandler= async(req: UploadRequest,res: Response) : Promise<void>=>{

    try{

        const logo= req.files?.logo?.[0]
        const mainPicture = req.files?.mainpicture?.[0]

        //validate if logo and picture was uploaded
        if (!logo || !mainPicture){

            res.status(400).json({
                message:"Both logo and Picture is required"
            })
            return;
        }

        console.log(`logo original name is ${logo.originalname} and the main picture name is ${mainPicture.originalname}`)
 

     res.status(200).json({
        message:"Image uploaded successfully"
     })   
    }catch(err){

        res.status(500).json({
            error:"Something went wrong"
        })

    }


}