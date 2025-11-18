import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'SubscriptionName is required'],
        trim: true,
        maxlength: 50,
        minlength: 5,
    },
    price:{
        type: Number,
        required: [true, 'SubscriptionPrice is required'],
        min: [0, 'SubscriptionPrice must be greater than 0'],

    },
    currency:{
        type: String,
        required: [true, 'SubscriptionCurrency is required'],
        enum:['USD','EUR',"KSH"],
        default:"USD"
    },
    frequency:{
        type: String,
        enum:['daily','weekly','monthly','yearly'],

    },
    category:{
        type: String,
        enum:['sports','news','entertainment','finance','politics','technology','other'],
        required: [true, 'SubscriptionCategory is required'],

    },
    paymentMethod:{
        type: String,
        required: [true, 'PaymentMethods is required'],
        trim: true,
    },
    status:{
        type: String,
        enum:['active','canceled','expired'],
        default: 'active',


    },
    startDate:{
        type: Date,
        required: [true, 'SubscriptionStartDate is required'],
        validate: {
            validator:(value)=>value < new Date(),
            message: 'SubscriptionStartDate is must be in the past',
        }
    },
    renewalDate:{
        type: Date,

        validate: {
            validator:function (value)
            {
               return  value > this.startDate()
            },
            message: 'SubscriptionEndDate is must be after start date',
        }
    },
    user:{
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        index: true,
        required: [true, 'SubscriptionUser is required'],
    }

}, { timestamps: true });

subscriptionSchema.pre('save', async function (next) {
    if(!this.renewalDate){
        const renewalPeriods={
            daily:1,
            weekly:7,
            monthly:30,
            yearly:365,
        }
        this.renewalDate=new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate()+renewalPeriods[this.frequency]);
    }
    if (this.renewalDate < new Date()){
        this.status = 'expired';
    }
    next()
})

const Subscription = mongoose.model('Subscription',subscriptionSchema);
export default Subscription;