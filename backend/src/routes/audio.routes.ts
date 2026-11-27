import { Router } from 'express';
import { AudioController } from '../controllers/audio.controller';

const router = Router();

router.post('/synthesize', AudioController.synthesize);
router.get('/speak', AudioController.speak);
router.get('/tour/:id', AudioController.getTourAudio);
router.get('/site', AudioController.getSiteAudio);

export default router;
