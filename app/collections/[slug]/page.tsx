import { notFound } from 'next/navigation';
import Link from 'next/link';
import { collectionRepository, artifactRepository, museumRepository } from '@/lib/repositories';
import { Shell, Eyebrow, ArtifactCard, DemoNotice } from '@/components/site';
export default function CollectionDetail({params}:{params:{slug:string}}){const c=collectionRepository.findBySlug(params.slug);if(!c)notFound();const m=museumRepository.list().find(x=>x.id===c.museumId);const items=artifactRepository.byCollection(c.id);return <Shell><section className="page-hero"><div className="container"><div className="breadcrumb"><Link href="/">Trang chủ</Link> / <Link href="/collections">Bộ sưu tập</Link> / {c.title}</div><Eyebrow>{m?.name}</Eyebrow><h1>{c.title}</h1><p>{c.description}</p></div></section><section className="section container"><DemoNotice/><div style={{height:32}}/><div className="artifact-grid">{items.map(a=><ArtifactCard key={a.id} artifact={a}/>)}</div></section></Shell>}
