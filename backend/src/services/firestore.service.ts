import { db } from '../config/firebase';
import { CulturalArtifact, SiteReview } from '@prj-van-hoa/shared';

export class FirestoreService {
  private static artifactCol = 'artifacts';
  private static siteCol = 'heritage_sites';
  private static festivalCol = 'festivals';

  // --- Artifacts ---
  static async getAllArtifacts(category?: string, limit: number = 30) {
    let query: FirebaseFirestore.Query = db.collection(this.artifactCol);
    if (category) {
      query = query.where('category', '==', category);
    }
    const snapshot = await query.limit(limit).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CulturalArtifact));
  }

  static async getArtifactById(id: string) {
    const doc = await db.collection(this.artifactCol).doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() } as CulturalArtifact;
  }

  static async getArtifactByCode(code: string) {
    const snapshot = await db.collection(this.artifactCol).where('code', '==', code).limit(1).get();
    if (snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() } as CulturalArtifact;
  }

  static async createArtifact(data: Omit<CulturalArtifact, 'id'>) {
    const docRef = await db.collection(this.artifactCol).add({
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    return { id: docRef.id, ...data };
  }

  // --- Heritage Sites ---
  static async getAllSites(limit: number = 50) {
    const snapshot = await db.collection(this.siteCol).limit(limit).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  static async getSiteById(id: string) {
    const doc = await db.collection(this.siteCol).doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  }

  static async createSite(data: any) {
    const docRef = await db.collection(this.siteCol).add({
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    return { id: docRef.id, ...data };
  }

  static async addSiteReview(siteId: string, review: SiteReview) {
    const docRef = db.collection(this.siteCol).doc(siteId);
    const doc = await docRef.get();
    if (!doc.exists) return null;

    const currentData = doc.data() || {};
    const existingReviews: SiteReview[] = Array.isArray(currentData.reviews)
      ? currentData.reviews
      : [];
    const updatedReviews = [review, ...existingReviews];
    const currentCount = Number(currentData.reviewCount || existingReviews.length);
    const nextCount = currentCount + 1;

    await docRef.update({
      reviews: updatedReviews,
      reviewCount: nextCount,
      updatedAt: new Date().toISOString(),
    });

    return {
      review,
      reviews: updatedReviews,
      reviewCount: nextCount,
    };
  }

  // --- Festivals ---
  static async getAllFestivals(limit: number = 30) {
    const snapshot = await db.collection(this.festivalCol).limit(limit).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }
}
