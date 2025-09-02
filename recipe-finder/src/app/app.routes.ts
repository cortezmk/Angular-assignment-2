import { Routes } from '@angular/router';
import { RecipeListComponent } from './components/recipe-list/recipe-list.component';
import { RecipeDetailComponent } from './components/recipe-detail/recipe-detail.component';
import { RecipeCreateComponent } from './components/recipe-create/recipe-create.component';
import { RecipeResolver } from './resolvers/recipe.resolver';
import { CanDeactivateGuard } from './guards/can-deactivate.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/recipes', pathMatch: 'full' },
  { path: 'recipes', component: RecipeListComponent },
  { 
    path: 'recipes/new', 
    component: RecipeCreateComponent,
    canDeactivate: [CanDeactivateGuard]
  },
  { 
    path: 'recipes/:id', 
    component: RecipeDetailComponent,
    resolve: { recipe: RecipeResolver }
  },
  { path: '**', redirectTo: '/recipes' }
];
