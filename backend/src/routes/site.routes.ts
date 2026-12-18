import { Router } from 'express';
import { SiteController } from '../controllers/site.controller';

const router = Router();

router.get('/', SiteController.getAll);
router.get('/festivals', SiteController.getFestivals);
router.get('/:id', SiteController.getById);
router.post('/', SiteController.create);
router.post('/:id/reviews', SiteController.addReview);

export default router;
