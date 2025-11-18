const errorMiddleware = (err, req, res, next) => {
    try {
        let error={...err}

        error.message = err.message;
        console.log(err)

        //  Mongoose bad objectid
        if(err.name ==='CastError'){
            const message = 'Resource not found';
            error=new Error(error.message);
            error.status = 404;

        }
        //mongoose duplicate key
        if(err.code === 11000){
            const message = 'duplicate value entered';
            error=new Error(error.message);
            error.status = 400;
        }
        //mongoose validation error
        if(err.name === 'ValidationError'){
            const message =Object.values(err.errors).map(val=>val.message).join(', ');
            error=new Error(error.message);
            error.status = 400;

        }

        res.status(error.status||500).json({success:false,error:error.message||'server error'});



    }catch (error){
        next(err)
    }
}

export default errorMiddleware