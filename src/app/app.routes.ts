import { Routes } from '@angular/router';
import { Main } from './componenets/main/main';
import { WhoWeAre } from './componenets/who-we-are/who-we-are';
import { Blog } from './componenets/blog/blog';

export const routes: Routes = [
    {path: '', redirectTo: 'blog', pathMatch: 'full'},
    {path: 'home', component: Main, title: 'Main'},
    {path: 'about', component: WhoWeAre, title: 'WhoWeAre'},
    {path: 'blog', component: Blog, title: 'Blog'},
    {path: '**', component: Blog, title: 'Blog'},
];
