import express from 'express';
import { urlShortner, urlRedirect } from '../controller/urlController.js';
const router = express.Router();

router.post('/shorten',urlShortner);
router.get('/:code',urlRedirect);
export default router;