import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
const router = Router();

// List patients (hospital scoped)
router.get('/:hospitalId/patients', async (req, res) => {
  const { hospitalId } = req.params;
  const patients = await prisma.patient.findMany({ where: { hospitalId } });
  res.json(patients);
});

export default router;
