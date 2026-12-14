import { Router, type Response, type NextFunction, type Request } from "express";
import { AppError, Item } from "../types/item.types";
import { requireStudentHeader, validateNewItem} from "../middleware/validator.middleware";

const itemsRouter = Router()

// Mockup data
const items: Item[] = [
    {
        id: 1,
        name: 'Mechnaical Keyboard',
        price: 2480,
        createdAt: new Date().toLocaleDateString()
    },
    {
        id: 2,
        name: 'Wireless Mouse',
        price: 1990,
        createdAt: new Date().toLocaleDateString()
    }
]

let nextId = 3

itemsRouter.get('/', (req: Request, res: Response) => {
    res.status(200).json({status: 'success', count: items.length, data: items})
})


itemsRouter.get('/:id', (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params
    const idInt = Number(id)
    if (isNaN(idInt)) {
        next(new AppError('ID must be a number', 400))
        return
    }

    const item = items.find((item) => item.id == idInt)
    if (!item) {
        next(new AppError('Item not found', 404))
        return
    }
    res.status(200).json({status: 'success', data: item})
})


itemsRouter.post('/', requireStudentHeader, validateNewItem, (req: Request, res: Response) => {
    const {name, price} = req.body
    const newItem: Item = {
        id: nextId,
        name: name,
        price: price,
        createdAt: new Date().toLocaleDateString()
    }
    items.push(newItem)
    nextId += 1
    res.status(201).json({status: 'success', message: 'New Item is added successfully'})
})


itemsRouter.delete('/:id', requireStudentHeader, (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params
    const idInt = Number(id)
    if (isNaN(idInt)) {
        next(new AppError('ID must be a number', 400))
        return
    }

    const itemIndex = items.findIndex((item) => item.id == idInt)
    if (itemIndex === -1) {
        next(new AppError('Item not found', 404))
        return
    }
    items.splice(itemIndex, 1)

    res.status(200).json({status: 'success', message: "Item is removed successfully"})
})


export default itemsRouter