import aj from '../config/arcjet.js'

const arcjetMiddleware = async (req, res, next) => {
    try {
        const decision = await aj.protect(req,{requested: 1})
        if (decision.isDenied()) {
            if (decision.reason.isBot()) return res.status(403).json({error: 'Bot detected'})
            if (decision.reason.isRateLimit()) return res.status(429).json({error: 'Rate Limit exceeded'})
            return res.status(404).json({error: 'ACCESS DENIED'})
        }
        next()




    } catch (error) {
        console.log("ARCJET MIDDLEWARE ERROR", error)
        next(error)
    }
}

export default arcjetMiddleware