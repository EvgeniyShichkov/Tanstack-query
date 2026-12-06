import type {FC} from 'react';
import {skipToken, useQuery, useQueryClient} from "@tanstack/react-query";
import {api} from "../../api/api.ts";
import type {Post} from "../../types";
import { useParams } from 'react-router';

export interface IPostsDetailsProps {
    className?: string;
}

async function getPostById(id: number | string) {
    const response = await api.get<Post>(`/posts/${id}`)
    return response.data
}

export const PostsDetails: FC<IPostsDetailsProps> = ({className}) => {
    const { id } = useParams<{id: string}>()
    const queryClient = useQueryClient()

    const {data: post} = useQuery({
        queryKey: ['post', id],
        queryFn: id ? () => getPostById(id) : skipToken,
        placeholderData: () => {
            const posts = queryClient.getQueryData<Post[]>(['posts'])
            return posts?.find((p) => String(p.id) === id)
        }
    })
    return (
        <div className={[className].join(', ')}>
            <h3>{post?.id}.{post?.title}</h3>
            {post && (
                <div>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ad consequatur dignissimos dolores eveniet
                    ipsum molestiae necessitatibus optio possimus quo quos. Amet atque consequatur deserunt dignissimos
                    distinctio ducimus eaque, laboriosam, non numquam optio perferendis perspiciatis vel. Accusantium
                    deserunt eius eveniet porro vitae? Dolorem harum iusto magni mollitia quisquam sapiente tempore? A
                    accusamus architecto asperiores, assumenda aut consectetur debitis dolorem ea, eius, fuga id iste
                    molestiae molestias mollitia non possimus quam quas quasi recusandae repellendus sit ut vel. Harum
                    illum iusto laborum voluptatibus? Animi aut blanditiis culpa delectus dolore doloribus eaque, error,
                    facere facilis harum itaque laudantium libero modi nemo nihil nostrum, odit praesentium provident
                    quibusdam quo quos repellat saepe sint tempore temporibus voluptas voluptatibus. Dicta, dolores
                    eaque excepturi laborum magnam nihil officiis ratione tempore. Adipisci aliquam aperiam assumenda
                    atque aut autem cumque distinctio ea eos est ipsum itaque iure laboriosam laborum laudantium minus
                    modi natus nisi nobis numquam odit officiis perspiciatis placeat quae quasi qui quod recusandae
                    reiciendis repellendus similique sit tempore totam velit, veritatis vitae voluptas voluptatem! A
                    aperiam debitis eligendi, facilis minus nostrum placeat quibusdam ullam! Consequuntur doloremque
                    doloribus ipsam temporibus voluptate! Consequuntur distinctio dolores facere id in quidem quo sed
                    totam! A ad alias aliquam amet, animi architecto consequatur distinctio doloribus ea error esse et
                    id ipsum maiores minima nostrum quaerat quas quibusdam similique sunt, unde, voluptas voluptate!
                    Aliquam aperiam, assumenda at atque deleniti dolore doloribus et facilis, fuga nam natus
                    necessitatibus praesentium quaerat quas sapiente similique soluta vitae. Accusamus aliquam atque aut
                    distinctio ipsa laudantium nisi obcaecati quia voluptate. Facilis fugiat incidunt nam praesentium
                    tempora vitae voluptas! Cupiditate expedita facere id libero nulla porro praesentium quam quis
                    tempora tenetur? Assumenda doloremque labore laudantium molestiae necessitatibus non, repellendus
                    repudiandae veritatis voluptatum? Aliquam assumenda atque distinctio, laboriosam magnam maxime modi
                    natus nihil numquam quos rem, sint. Aliquid architecto beatae blanditiis consectetur cum cupiditate
                    dignissimos dolore dolores dolorum eveniet exercitationem, facere facilis fuga harum illo in iusto
                    labore laboriosam modi necessitatibus neque nisi odio perspiciatis praesentium quaerat quia quo rem
                    repellat saepe suscipit totam vitae voluptas voluptatibus? Accusamus alias beatae distinctio eum
                    explicabo illum impedit molestias neque rerum saepe. Inventore, laborum, provident. A accusantium
                    consectetur culpa dicta dolorum explicabo, illo neque obcaecati repellat unde! Accusamus aliquam
                    aperiam aut culpa, deserunt eum facilis fugiat impedit iste libero, nemo, odit officia placeat
                    praesentium quam similique sint tenetur. Distinctio ex facilis hic nihil porro, quasi quia quo
                    ratione reprehenderit soluta, veritatis voluptatem. Accusantium at cumque dignissimos, dolor
                    doloremque eveniet inventore iusto labore maiores minima, mollitia nesciunt nulla odit placeat
                    quisquam, quod repellat tempore vitae voluptates voluptatum! Accusantium animi aspernatur
                    blanditiis, deserunt dicta dolorum incidunt laudantium libero magni, mollitia necessitatibus odio
                    perferendis quaerat sequi, voluptatibus. Ad, beatae consectetur cum, dignissimos, dolor eius eveniet
                    expedita inventore iure maiores officiis perferendis quisquam quo quod reiciendis rem sequi tempora
                    vero. Alias aliquid amet dignissimos iure molestias obcaecati officiis. Dolorem dolores eum impedit
                    libero nesciunt nostrum quod similique sint sunt? Aliquam aliquid autem deserunt dicta est, et
                    excepturi inventore natus nisi officia, saepe sunt. Minima neque possimus reprehenderit?
                </div>
            )}
        </div>
    );
};

PostsDetails.displayName = 'PostsDetails';
