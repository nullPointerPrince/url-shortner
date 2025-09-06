import Url from '../model/urlModel.js';
import shortid from 'shortid';

export const urlShortner = async(req,res)=>{
    try{
        const {originalUrl} = req.body;
        if(!originalUrl || !/^https?:\/\/.+/.test(longUrl)){
            return res.status(400).json("Invalid URL");
        }
        const existUrl = Url.findOne({originalUrl});
        if(!existUrl){
            return res.status(400).json("URL not found");
        }

        const urlCode = shortid.generate();
        const shortUrl = `${process.env.BASE_URL}/${urlCode}`;
        const newUrl = new Url({originalUrl,shortUrl,urlCode});
        await newUrl.save();
        res.status(201).json(newUrl);
    }catch(err){
        res.status(500).json("Server Error");
    }
}

export const urlRedirect = async(req,res)=>{
    try{
        const url = await Url.findOne({urlCode:req.params.code});
        if(url){
            return res.redirect(url.originalUrl);
        }else{
            return res.status(404).json("No URL Found");
        }
    }catch(err){
        res.status(500).json("Server Error");
    }
};
