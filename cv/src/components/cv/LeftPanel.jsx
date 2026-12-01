import './Left.css'
//import jsPDF from '../assets/librarys/jsPDF/jspdf.umd.min.js';

export default function LeftPanel({ data, type, leng }) {
    
    console.log("leng: ",leng)
      
    let pathImages = "images/";
    process.env.NODE_ENV === "production" ? pathImages="images/" : pathImages="../../src/assets/images/"
    const iconsSvg = ['correo.png', 'github.png', 'linkedin.png']
    
    
    return (
        
        <div id='leftHtml'>
            
            <div id="perfil" className='default'>
                {data.perfil == null ?
                    <h2>No hay perfil disponible</h2>
                    :
                    <div id='datosPerfil'>
                        <img src={`${pathImages +data.perfil.foto}`} className='default'/>
                        <h1 > {data.perfil.nombre} </h1>
                        <p className='pText ' style={{ marginTop: "10px" }}>{data.perfil.rol}</p>
                    </div>
                }
            </div>

            <div id="redes" className='default'>
                {data.redes == null ?
                    <h4>No hay redes disponibles</h4>
                    :
                    <div>

                        <div className='content marginSocial '>
                            <img src={`${pathImages + iconsSvg[0]}`} >
                            </img>

                            <a href={`http://${data.redes.correo}`}  >{data.redes.correo} </a>
                        </div >

                        <div className='content marginSocial'>
                            <img src={`${pathImages + iconsSvg[1]}`}  >
                            </img>
                            <a href={data.redes.github}  >fmps91</a>
                        </div>

                        <div className='content marginSocial'>
                            <img src={`${pathImages + iconsSvg[2]}`}  >
                            </img>
                           
                            <a href={data.redes.linkeding}  >linkedin.com/in/miguel...</a>      
                            
                        </div >
                    </div >

                }
            </div>



            <div id="educacion" className='default items'>
                <p className='default pTitle'>{type["educación"]}</p>
                {data.educación == null ?
                    <p>No hay redes disponibles</p>
                    :
                    <div>
                        {data.educación.map((v,e) => {
                            return (
                                <div className='default' key={e}>
                                    <div >
                                        <p className='pTitle'>{v.titulo}</p>
                                    </div>
                                    <div>
                                        <p className='pText'>{v.instituto}</p>
                                    </div>
                                    <div>
                                        <p className='pText'>{v.duración}</p>
                                    </div>
                                </div>
                            )
                        })
                        }
                        
                    </div>
                }


            </div>

            <div id="lenguajes" className='default items' >
                <p className='default pTitle'>{type["lenguajes"]}</p>
                {data.idiomas == null ?
                    <p>No hay idiomas disponibles</p>
                    :
                    <div>
                        {data.idiomas.map((v,e) => {

                            return (
                                <p key={e} className='pText'>{v}</p>
                            )
                        })
                        }

                    </div>
                }
            </div>

            <div id="intereses" className='default items'>
                <p className='default pTitle'>{type["intereses"]}</p>
                {data.intereses == null ?
                    <h4>No hay intereses disponibles</h4>
                    :
                    <div>
                        {data.intereses.map((v,e) => {

                            return (
                                <p  key={e} className='pText'>{v}</p>
                            )
                        })
                        }

                    </div>
                }
            </div>

            <div id="cv" className='default items' style={{ paddingBottom: "1em" }}>
                <p className='pTitle'>{type["descargas"]}</p>
                <div>
                <a className='pText' href={`${pathImages}cv_${leng}.pdf`} download>CV PDF</a>
                </div>
                
                
            </div>
        </div>
    )
}
