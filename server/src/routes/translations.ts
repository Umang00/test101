import { Router, Request, Response } from 'express';
import { sql } from '../db/index.js';
import { translateCorporateBS } from '../data/translations.js';
import crypto from 'crypto';

const router = Router();

// Generate anonymous hash from IP
function generateVoterHash(req: Request): string {
  const ip = req.ip || req.socket.remoteAddress || 'anonymous';
  return crypto.createHash('sha256').update(ip + 'decodify-salt').digest('hex').slice(0, 16);
}

// POST /api/translations/decode - Translate corporate BS
router.post('/decode', async (req: Request, res: Response) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Text is required' });
    }

    if (text.length > 2000) {
      return res.status(400).json({ error: 'Text too long (max 2000 characters)' });
    }

    const result = translateCorporateBS(text);
    res.json(result);
  } catch (error) {
    console.error('Decode error:', error);
    res.status(500).json({ error: 'Failed to decode corporate BS' });
  }
});

// GET /api/translations/wall-of-shame - Get top voted translations
router.get('/wall-of-shame', async (req: Request, res: Response) => {
  try {
    if (!sql) {
      // Return mock data when no database
      return res.json({
        translations: getMockWallOfShame(),
        total: 10
      });
    }

    const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
    const offset = parseInt(req.query.offset as string) || 0;

    const translations = await sql`
      SELECT id, corporate_bs, honest_translation, category, upvotes, downvotes,
             created_at, is_featured,
             (upvotes - downvotes) as score
      FROM translations
      ORDER BY score DESC, created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    const countResult = await sql`SELECT COUNT(*) as total FROM translations`;
    const total = parseInt(countResult[0].total);

    res.json({ translations, total });
  } catch (error) {
    console.error('Wall of shame error:', error);
    res.status(500).json({ error: 'Failed to fetch wall of shame' });
  }
});

// POST /api/translations/submit - Submit new translation
router.post('/submit', async (req: Request, res: Response) => {
  try {
    const { corporateBS, honestTranslation } = req.body;

    if (!corporateBS || !honestTranslation) {
      return res.status(400).json({ error: 'Both fields are required' });
    }

    if (corporateBS.length > 500 || honestTranslation.length > 500) {
      return res.status(400).json({ error: 'Text too long (max 500 characters each)' });
    }

    const submitterHash = generateVoterHash(req);

    if (!sql) {
      return res.json({
        success: true,
        message: 'Submission received (demo mode)'
      });
    }

    await sql`
      INSERT INTO submissions (corporate_bs, honest_translation, submitter_hash)
      VALUES (${corporateBS}, ${honestTranslation}, ${submitterHash})
    `;

    res.json({ success: true, message: 'Submission received! It will appear after review.' });
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({ error: 'Failed to submit translation' });
  }
});

// POST /api/translations/:id/vote - Vote on a translation
router.post('/:id/vote', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { voteType } = req.body;

    if (!['up', 'down'].includes(voteType)) {
      return res.status(400).json({ error: 'Invalid vote type' });
    }

    if (!sql) {
      return res.json({ success: true, message: 'Vote recorded (demo mode)' });
    }

    const voterHash = generateVoterHash(req);

    // Check if user already voted
    const existingVote = await sql`
      SELECT vote_type FROM votes
      WHERE translation_id = ${parseInt(id)} AND voter_hash = ${voterHash}
    `;

    if (existingVote.length > 0) {
      if (existingVote[0].vote_type === voteType) {
        return res.status(400).json({ error: 'Already voted' });
      }

      // Change vote
      await sql`
        UPDATE votes SET vote_type = ${voteType}
        WHERE translation_id = ${parseInt(id)} AND voter_hash = ${voterHash}
      `;

      // Update counts
      if (voteType === 'up') {
        await sql`UPDATE translations SET upvotes = upvotes + 1, downvotes = downvotes - 1 WHERE id = ${parseInt(id)}`;
      } else {
        await sql`UPDATE translations SET upvotes = upvotes - 1, downvotes = downvotes + 1 WHERE id = ${parseInt(id)}`;
      }
    } else {
      // New vote
      await sql`
        INSERT INTO votes (translation_id, vote_type, voter_hash)
        VALUES (${parseInt(id)}, ${voteType}, ${voterHash})
      `;

      if (voteType === 'up') {
        await sql`UPDATE translations SET upvotes = upvotes + 1 WHERE id = ${parseInt(id)}`;
      } else {
        await sql`UPDATE translations SET downvotes = downvotes + 1 WHERE id = ${parseInt(id)}`;
      }
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Vote error:', error);
    res.status(500).json({ error: 'Failed to record vote' });
  }
});

// Mock data for Wall of Shame when no database
function getMockWallOfShame() {
  return [
    {
      id: 1,
      corporate_bs: "Let's circle back on this",
      honest_translation: "I'm going to forget about this entirely",
      category: "meetings",
      upvotes: 1542,
      downvotes: 23,
      is_featured: true
    },
    {
      id: 2,
      corporate_bs: "We're like a family here",
      honest_translation: "We'll guilt trip you into free overtime",
      category: "culture",
      upvotes: 1389,
      downvotes: 45,
      is_featured: true
    },
    {
      id: 3,
      corporate_bs: "Per my last email",
      honest_translation: "Learn to f*cking read",
      category: "email",
      upvotes: 1256,
      downvotes: 12,
      is_featured: true
    },
    {
      id: 4,
      corporate_bs: "Unlimited PTO",
      honest_translation: "No vacation because you'll feel guilty taking any",
      category: "benefits",
      upvotes: 1102,
      downvotes: 34,
      is_featured: false
    },
    {
      id: 5,
      corporate_bs: "Fast-paced environment",
      honest_translation: "Chaotic mess with no work-life balance",
      category: "culture",
      upvotes: 987,
      downvotes: 28,
      is_featured: false
    },
    {
      id: 6,
      corporate_bs: "Wearing many hats",
      honest_translation: "Doing 5 jobs for 1 salary",
      category: "workload",
      upvotes: 945,
      downvotes: 19,
      is_featured: false
    },
    {
      id: 7,
      corporate_bs: "Let's take this offline",
      honest_translation: "Shut up, you're embarrassing yourself in front of everyone",
      category: "meetings",
      upvotes: 876,
      downvotes: 41,
      is_featured: false
    },
    {
      id: 8,
      corporate_bs: "Friendly reminder",
      honest_translation: "Do this now or face consequences",
      category: "email",
      upvotes: 823,
      downvotes: 15,
      is_featured: false
    },
    {
      id: 9,
      corporate_bs: "Growth opportunity",
      honest_translation: "More work, same pay",
      category: "career",
      upvotes: 756,
      downvotes: 22,
      is_featured: false
    },
    {
      id: 10,
      corporate_bs: "We need to rightsize",
      honest_translation: "Mass layoffs incoming",
      category: "layoffs",
      upvotes: 698,
      downvotes: 8,
      is_featured: true
    }
  ];
}

export default router;
