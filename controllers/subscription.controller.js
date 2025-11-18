import Subscription from "../database/models/subscription.model.js";

const createSubscription = async (req, res,next) => {
    try {
        const subscription = await  Subscription.create(
            {...req.body,
            user: req.user._id}
        )
        res.status(201).json({
            subscription, data: {
                success: true,
            }

        })

    }catch (error){
        next(error)
    }

}
export const getUserSubscriptions = async (req, res,next) => {
    try {
        if(req.user.id!==req.params.id){
            const error= new Error('you are not the account owner');
            next(error)
            throw error;
        }
        const subscriptions= await Subscription.find({user:req.params.id})
        res.status(200).json({success:true,data:subscriptions})

    }catch (error){
        next(error)
    }

}
export default createSubscription;