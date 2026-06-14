import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, switchMap, map, of } from "rxjs";
import { marked } from "marked";

export interface Post {
    slug: string;
    title: string;
    date: string;
    excerpt: string;
    category: string;
    file: string;
}

@Injectable({
    providedIn: 'root'
})
export class Blog {

    private postsUrl = 'posts/posts.json';

    constructor(private http: HttpClient) {}

    //Obtiene la lista de todos los posts (oredenados por fecha, más reciente primero)
    getPosts(): Observable<Post[]> {
        return this.http.get<Post[]>(this.postsUrl).pipe(
            map(posts => posts.sort((a, b) =>
                new Date(b.date).getTime() - new Date(a.date).getTime()
            ))
        );
    }

    // Obtiene unpost especifico por su slug, junto con su contenido HTML ya parseado
    getPostBySlug(slug: string): Observable<{ meta: Post; content: string } | null> {
        return this.getPosts().pipe(
            switchMap(posts => {
                const meta = posts.find(p => p.slug == slug);

                if (!meta){
                    return of(null);
                }

                return this.http.get(`posts/${meta.file}`, { responseType: 'text' }).pipe(
                    map(markdown => ({
                        meta,
                        content: marked.parse(markdown) as string
                    }))
                );
            })
        );
    }
}