import { Injectable, signal, computed } from '@angular/core';
import { Recipe } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private readonly STORAGE_KEY = 'recipes';
  private recipes = signal<Recipe[]>([]);

  constructor() {
    this.loadFromStorage();
    this.initializeSampleData();
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        const recipes = JSON.parse(stored);
        this.recipes.set(recipes);
      } catch (error) {
        console.error('Error loading recipes from storage:', error);
        this.recipes.set([]);
      }
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.recipes()));
  }

  private initializeSampleData(): void {
    if (this.recipes().length === 0) {
      const sampleRecipes: Recipe[] = [
        {
          id: '1',
          name: 'Classic Chocolate Chip Cookies',
          description: 'Soft and chewy chocolate chip cookies with a golden brown exterior and gooey chocolate centers.',
          tags: ['dessert', 'quick', 'baking'],
          ingredients: [
            '2 1/4 cups all-purpose flour',
            '1 tsp baking soda',
            '1 tsp salt',
            '1 cup unsalted butter, softened',
            '3/4 cup granulated sugar',
            '3/4 cup brown sugar',
            '2 large eggs',
            '2 tsp vanilla extract',
            '2 cups chocolate chips'
          ],
          steps: [
            'Preheat oven to 375°F (190°C)',
            'Mix flour, baking soda, and salt in a bowl',
            'Cream butter and sugars until fluffy',
            'Beat in eggs and vanilla',
            'Gradually mix in flour mixture',
            'Stir in chocolate chips',
            'Drop rounded tablespoons onto baking sheets',
            'Bake for 9-11 minutes until golden brown'
          ],
          createdAt: new Date('2024-01-01').toISOString()
        },
        {
          id: '2',
          name: 'Vegetarian Pasta Primavera',
          description: 'A colorful and healthy pasta dish loaded with fresh spring vegetables in a light cream sauce.',
          tags: ['vegetarian', 'pasta', 'healthy'],
          ingredients: [
            '1 lb fettuccine pasta',
            '2 cups broccoli florets',
            '1 cup cherry tomatoes, halved',
            '1 cup bell peppers, sliced',
            '1/2 cup peas',
            '3 cloves garlic, minced',
            '1/4 cup olive oil',
            '1/2 cup heavy cream',
            '1/2 cup parmesan cheese',
            'Salt and pepper to taste'
          ],
          steps: [
            'Cook pasta according to package directions',
            'Steam broccoli until tender-crisp',
            'Sauté garlic in olive oil until fragrant',
            'Add vegetables and cook until tender',
            'Stir in cream and parmesan',
            'Toss with cooked pasta',
            'Season with salt and pepper',
            'Serve immediately'
          ],
          createdAt: new Date('2024-01-02').toISOString()
        },
        {
          id: '3',
          name: 'Quick Breakfast Smoothie',
          description: 'A nutritious and delicious smoothie perfect for busy mornings, packed with fruits and protein.',
          tags: ['breakfast', 'quick', 'healthy', 'vegan'],
          ingredients: [
            '1 banana, frozen',
            '1 cup mixed berries',
            '1 cup almond milk',
            '1 scoop vanilla protein powder',
            '1 tbsp chia seeds',
            '1 tbsp honey (optional)'
          ],
          steps: [
            'Add all ingredients to a blender',
            'Blend until smooth and creamy',
            'Add more liquid if too thick',
            'Pour into a glass and enjoy immediately'
          ],
          createdAt: new Date('2024-01-03').toISOString()
        }
      ];

      this.recipes.set(sampleRecipes);
      this.saveToStorage();
    }
  }

  getAllRecipes() {
    return this.recipes.asReadonly();
  }

  getRecipeById(id: string): Recipe | undefined {
    return this.recipes().find(recipe => recipe.id === id);
  }

  addRecipe(recipe: Omit<Recipe, 'id' | 'createdAt'>): Recipe {
    const newRecipe: Recipe = {
      ...recipe,
      id: this.generateId(),
      createdAt: new Date().toISOString()
    };
    
    this.recipes.update(recipes => [...recipes, newRecipe]);
    this.saveToStorage();
    return newRecipe;
  }

  updateRecipe(id: string, updates: Partial<Recipe>): Recipe | undefined {
    const index = this.recipes().findIndex(recipe => recipe.id === id);
    if (index === -1) return undefined;

    const updatedRecipe = { ...this.recipes()[index], ...updates };
    this.recipes.update(recipes => 
      recipes.map(recipe => recipe.id === id ? updatedRecipe : recipe)
    );
    this.saveToStorage();
    return updatedRecipe;
  }

  deleteRecipe(id: string): boolean {
    const index = this.recipes().findIndex(recipe => recipe.id === id);
    if (index === -1) return false;

    this.recipes.update(recipes => recipes.filter(recipe => recipe.id !== id));
    this.saveToStorage();
    return true;
  }

  searchRecipes(query: string, selectedTags: string[] = []): Recipe[] {
    const recipes = this.recipes();
    
    return recipes.filter(recipe => {
      const matchesQuery = !query || 
        recipe.name.toLowerCase().includes(query.toLowerCase()) ||
        recipe.description.toLowerCase().includes(query.toLowerCase());
      
      const matchesTags = selectedTags.length === 0 || 
        selectedTags.some(tag => recipe.tags.includes(tag));
      
      return matchesQuery && matchesTags;
    });
  }

  getAllTags(): string[] {
    const allTags = this.recipes().flatMap(recipe => recipe.tags);
    return [...new Set(allTags)].sort();
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
